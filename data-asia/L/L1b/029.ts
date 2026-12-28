import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "ルギアLEGEND" },
	illustrator: "Shinji Higuchi",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "うみのかみさま と つたえられる ポケモン。 あらしのよる すがたを みたという はなしが つたえられる。" },
	stage: "Basic",
	suffix: "Legend",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "オーシャングロウ" },
			effect: { ja: "自分の番に、このカードを場に出したとき、1回使える。自分の山札を上から5枚見て、その中のエネルギーをすべて、このポケモンにつける。残りのカードはトラッシュ。" },
		},
	],

	attacks: [
		{
			name: { ja: "エレメンタルブラスト" },
			damage: 200,
			cost: ["Fire", "Water", "Lightning"],
			effect: { ja: "このポケモンについている炎エネルギーと水エネルギーと雷エネルギーを、それぞれ1個ずつトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670022,
				tcgplayer: 608264,
			},
		},
		{ type: "holo" },
	],
	rarity: "LEGEND",
	dexId: [249],
}

export default card
