import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "キャモメ" },
	illustrator: "0313",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "切り立った 崖に 巣を つくり 海風を 利用して 広い空を 上昇し 滑空 するのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "もってくる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を1枚引く。" },
		},
		{
			name: { ja: "スプラッシュ" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481794,
				tcgplayer: 594927,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [278],
}

export default card
