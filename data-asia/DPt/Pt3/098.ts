import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ファイヤー" },
	illustrator: "Toshinao Aoki",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "よぞらさえも あかくするほど、 はげしく もえあがる つばさで はばたく、 でんせつの ポケモン。" },
	stage: "Basic",
	level: 33,

	attacks: [
		{
			name: { ja: "ハイパーフレイム" },
			damage: 60,
			cost: ["Fire", "Fire", "Fire"],
			effect: { ja: "コインを1回投げオモテなら、自分の炎エネルギーを1個トラッシュ。ウラなら、自分のエネルギーをすべてトラッシュ。" },
		},
	],

	weaknesses: [],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677649,
				tcgplayer: 607440,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 677649 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [146],
}

export default card
