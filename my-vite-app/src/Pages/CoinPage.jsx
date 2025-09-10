
import { Button, LinearProgress, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ReactHtmlParser from "html-react-parser";
import CoinInfo from "../components/CoinInfo";
import { SingleCoin } from "../config/api";
import { numberWithCommas } from "../components/CoinsTable";
import { CryptoState } from "../CryptoContext";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase";

// Import axios for making API calls
import axios from "axios";

// Import necessary Chart.js components
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, PointElement, LineElement } from 'chart.js'; // Add LineElement here
import { Bar, Line } from 'react-chartjs-2'; // Assuming you're using Bar and Line charts

// Register the necessary components with Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  PointElement,  // Register PointElement for scatter/line points
  LineElement    // Register LineElement for Line chart
);

const CoinPage = () => {
  const { id } = useParams();
  const [coin, setCoin] = useState();
  const { currency, symbol, user, setAlert, watchlist } = CryptoState();

  const fetchCoin = async () => {
    try {
      const { data } = await axios.get(SingleCoin(id));
      setCoin(data);
    } catch (error) {
      console.error("Error fetching coin data:", error);
    }
  };

  const inWatchlist = watchlist.includes(coin?.id);

  const addToWatchlist = async () => {
    const coinRef = doc(db, "watchlist", user.uid);
    try {
      await setDoc(
        coinRef,
        { coins: watchlist ? [...watchlist, coin?.id] : [coin?.id] },
        { merge: true }
      );

      setAlert({
        open: true,
        message: `${coin.name} Added to the Watchlist !`,
        type: "success",
      });
    } catch (error) {
      setAlert({
        open: true,
        message: error.message,
        type: "error",
      });
    }
  };

  const removeFromWatchlist = async () => {
    const coinRef = doc(db, "watchlist", user.uid);
    try {
      await setDoc(
        coinRef,
        { coins: watchlist.filter((wish) => wish !== coin?.id) },
        { merge: true }
      );

      setAlert({
        open: true,
        message: `${coin.name} Removed from the Watchlist !`,
        type: "success",
      });
    } catch (error) {
      setAlert({
        open: true,
        message: error.message,
        type: "error",
      });
    }
  };

  useEffect(() => {
    fetchCoin();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!coin) return <LinearProgress style={{ backgroundColor: "gold" }} />;

  return (
    <div>
      <div>
        <img
          src={coin?.image.large}
          alt={coin?.name}
          height="200"
          style={{ marginBottom: 20 }}
        />
        <Typography variant="h3">{coin?.name}</Typography>
        <Typography variant="subtitle1">
          {ReactHtmlParser(coin?.description.en.split(". ")[0])}.
        </Typography>
        <div>
          <span>
            <Typography variant="h5">Rank:</Typography>
            &nbsp; &nbsp;
            <Typography variant="h5">
              {numberWithCommas(coin?.market_cap_rank)}
            </Typography>
          </span>
          <span>
            <Typography variant="h5">Current Price:</Typography>
            &nbsp; &nbsp;
            <Typography variant="h5">
              {symbol}{" "}
              {numberWithCommas(
                coin?.market_data.current_price[currency.toLowerCase()]
              )}
            </Typography>
          </span>
          <span>
            <Typography variant="h5">Market Cap:</Typography>
            &nbsp; &nbsp;
            <Typography variant="h5">
              {symbol}{" "}
              {numberWithCommas(
                coin?.market_data.market_cap[currency.toLowerCase()]
                  .toString()
                  .slice(0, -6)
              )}
              M
            </Typography>
          </span>
          {user && (
            <Button
              variant="outlined"
              onClick={inWatchlist ? removeFromWatchlist : addToWatchlist}
            >
              {inWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
            </Button>
          )}
        </div>
      </div>

      {/* CoinInfo component with a chart */}
      <CoinInfo coin={coin} />

      {/* Example Bar chart (adjust data as needed) */}
      <div style={{ width: "60%", margin: "auto" }}>
        <Bar
          data={{
            labels: ["Jan", "Feb", "Mar", "Apr"], // Example months
            datasets: [
              {
                label: "Price",
                data: [1000, 1200, 1300, 1100], // Example price data
                borderColor: "rgba(255, 99, 132, 1)",
                backgroundColor: "rgba(255, 99, 132, 0.2)",
              },
            ],
          }}
          options={{
            responsive: true,
          }}
        />
      </div>

      {/* Example Line chart (adjust data as needed) */}
      <div style={{ width: "60%", margin: "auto", marginTop: "40px" }}>
        <Line
          data={{
            labels: ["Jan", "Feb", "Mar", "Apr"], // Example months
            datasets: [
              {
                label: "Price",
                data: [1000, 1200, 1300, 1100], // Example price data
                borderColor: "rgba(75, 192, 192, 1)",  // Change the color to match your design
                backgroundColor: "rgba(75, 192, 192, 0.2)", // Optional, change this for styling
                fill: true,
              },
            ],
          }}
          options={{
            responsive: true,
          }}
        />
      </div>
    </div>
  );
};

export default CoinPage;
