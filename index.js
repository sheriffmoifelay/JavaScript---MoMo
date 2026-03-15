// MoMo Options:
balance = 300;
pin = 4114;

function Home(){
    let code = prompt('Enter MTN MoMo Code: ')

    if (code == ('*170#')){
        console.clear()
        MTN()
    }

    else{
        console.log('Incorrect MTN MoMo Code!!')
    }
}

function MTN(){
    console.clear()
    console.log('Unlock more deals, try our new MoMo App')
    console.log('1) Transfer Money')
    console.log('2) MoMoPay & Pay Bill')
    console.log('3) Airtime & Bundles')
    console.log('4) Allow Cash Out')
    console.log('5) Financial')
    console.log('# for next')
    let option = prompt('');

    if (option == 1){
        console.clear();
        Transfer();
    }

    if (option == 2){
        console.clear()
        MoMo_Pay();
    }

    if (option == 3){
        console.clear()
        Airtime();
    }

    if (option == 4){
        console.clear()
        Cash_Out();
    }

    if (option == 2){
        console.clear()
        Financial();
    }

    if (option == 2){
        console.clear()
        Next();
    }
}

function Transfer() {
        console.log("More offers await on the new MoMo App")
        console.log('1) MoMo User');
        console.log('2) Non MoMo User')
        console.log('3) Send with Care')
        console.log('4) Favorite')
        console.log('5) Other Networks')
        console.log('6) Bank Account')
        console.log('7) ')
        console.log('# for next')
        let option = prompt ('')

        if (option == 1){
            console.clear();
            console.log('This option supposed to take you to the "MoMo User" option, but is still under going deployment')
            console.log('')
            console.log('Please chose to go back or close the system:')
            console.log('1) Go Back')
            console.log('2) You are about to exit the system')
            let option = prompt ('')

                if (option == 1){
                    console.clear()
                    Transfer()
                }

                if (option == 2){
                    console.clear()
                    console.log('You have exited the system')
                }
        }

        if (option == 2){
            console.clear()
            console.log('This option supposed to take you to the "Non MoMo User" option, but is still under going deployment')
        }

        if (option == 3){
            console.clear()
            console.log('This option supposed to take you to the "Send with Care" option, but is still under going deployment')
        }

        if (option == 4){
            console.clear()
            console.log('This option supposed to take you to the "Favorite" option, but is still under going deployment')
        }

        if (option == 5){
            console.clear()
            console.log('This option supposed to take you to the "Other Networks" option, but is still under going deployment')
        }

        if (option == 6){
            console.clear()
            console.log('This option supposed to take you to the "Bank Account" option, but is still under going deployment')
        }

        if (option == 7){
            console.clear()
            console.log('This option supposed to take you to the "PaymentProvider" option, but is still under going deployment')
        }

        if (option == ('#')){
            console.clear()
            console.log('This option supposed to take you to more options, but is still under going deployment')
        }
}

function MoMo_Pay() {
        console.log("Don't miss out! More offers on the MoMo App")
        console.log('1) MoMoPay')
        console.log('2) Pay')
        console.log('# for next')
}

function Airtime() {
        console.log("Enjoy exclusive 100% bonus airtime only on the MoMo App")
        console.log('1) Airtime');
        console.log('2) Internet Bundles')
        console.log('3) Fixed Broadband')
        console.log('4) Schedule Airtime')
        console.log('0) Back')
}

function Cash_Out() {
        console.log("Allow Cash Out")
        console.log('1) Yes')
        console.log('2) No')
        console.log('3) Back')
}

function Financial() {
        console.log('Explore extra deals in the new MoMo app now')
        console.log("1) Bank Services")
        console.log('2) Savings')
        console.log('3) Loans')
        console.log('4) Pensions and Investments')
        console.log('5) Insurance')
        console.log('6) Trade Shares')
        console.log('0) Back')
}

function Next() {
        console.log("Services")
        console.log('6) My Wallet')
        console.log('7) Just4U(Offers for you)')
        console.log('8) MoMo App (300MB free data')
}
