import { Card } from "../../../interfaces";
import Set from "../S6K";

const card: Card = {
	set: Set,
	name: {
		ja: "マルマイン",
	},

	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	stage: "Stage1",

	abilities: [
		{
			type: "Ability",
			name: { ja: "エネエネはつでん" },
			effect: {
				ja: "このポケモンがベンチにいるなら、自分の番に1回使えて、使ったなら、このポケモンをきぜつさせる。自分の山札から雷エネルギーを2枚まで選び、自分の雷ポケモンに好きなようにつける。そして山札を切る。",
			},
		},
	],

	attacks: [
		{
			cost: ["Lightning", "Lightning", "Colorless"],
			name: { ja: "ライトニングボール" },
			damage: 100,
		},
	],

	weaknesses: [{ type: "Fighting", value: "x2" }],
	resistances: [],

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 560992,
				tcgplayer: 569320,
			},
		},
	],

	evolveFrom: {
		ja: "ビリリダマ",
	},

	retreat: 1,
	regulationMark: "D",
	rarity: "Secret Rare",
	dexId: [101],
};

export default card;
