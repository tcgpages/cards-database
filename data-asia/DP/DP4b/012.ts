import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "ファイヤー" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: { ja: "でんせつの とりポケモンの １ぴき。 ファイヤーが すがたを みせると はるが おとずれると いわれている。" },
	stage: "Basic",
	level: 47,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "フレイムチャージ" },
			effect: { ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。コインを1回投げオモテなら、自分のトラッシュの炎エネルギーを3枚まで選び、このポケモンにつける。" },
		},
	],

	attacks: [
		{
			name: { ja: "しゃくねつのつばさ" },
			damage: 100,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "自分の炎エネルギーをすべてトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698602,
				tcgplayer: 606859,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698602,
				tcgplayer: 606859,
			},
		},
	],
	rarity: "Rare",
	dexId: [146],
}

export default card
