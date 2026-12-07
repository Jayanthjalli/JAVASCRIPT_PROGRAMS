

switch(true){
    case marks>90 && marks<=100:
        result="topper";
        break;

    case marks>80 && marks<=90:
        result="first";
        break;

    case marks>70 && marks<=50:
        result="second";
        break;

    case marks>50 && marks<=35:
        result="failed";
        break;
    }
    console.log(result);