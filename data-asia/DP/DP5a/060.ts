import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "レックウザ" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "くもより はるかうえの オゾンそうに せいそくしているため ちじょうから すがたを みることは できない。" },
	stage: "Basic",
	level: 56,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "アクセルグロウ" },
			effect: {
				ja: "自分の番に1回使える。ウラが出るまでコインを投げ続ける。オモテが出るたび、自分のトラッシュの炎の基本エネルギーまたは雷の基本エネルギーを1枚、このポケモンにつける。このポケモンが特殊状態なら、または、自分の場に別の「レックウザ」がいるなら、このパワーは使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "てんくうのさばき" },
			damage: 150,
			cost: ["Fire", "Fire", "Lightning", "Lightning"],
			effect: { ja: "自分のエネルギーをすべてトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698506,
				tcgplayer: 606924,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698506,
				tcgplayer: 606924,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [384],
}

export default card
