import { Card } from "../../../interfaces";
import Set from "../SV-P";

const card: Card = {
	set: Set,
	name: {
		ja: "タイカイデンex",
	},

	illustrator: "PLANETA Yamashita",
	category: "Pokemon",
	hp: 260,
	types: ["Lightning"],

	stage: "Stage1",

	attacks: [
		{
			name: { ja: "リターンチャージ" },
			cost: ["Lightning"],
			effect: {
				ja: "このポケモンをベンチポケモンと入れ替える。その後、自分の手札から「基本雷エネルギー」を2枚まで選び、このポケモンにつける。",
			},
		},
		{
			name: { ja: "サンダーランス" },
			damage: "40+",
			cost: ["Colorless", "Colorless"],
			effect: {
				ja: "このポケモンについている[L]エネルギーの数×40ダメージ追加。",
			},
		},
	],

	weaknesses: [{ type: "Lightning", value: "x2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 766671,
				tcgplayer: 587898,
			},
		},
	],

	evolveFrom: {
		ja: "カイデン",
	},

	retreat: 0,
	regulationMark: "H",
	rarity: "Promo",
	dexId: [941],

	suffix: "EX",
};

export default card;
