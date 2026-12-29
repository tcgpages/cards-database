import { Card } from "../../../interfaces"
import Set from "../EP08"

const card: Card = {
	set: Set,
	name: { ja: "エイパム" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "おおきな きの うえで くらす。ねている あいだに おちないように しっぽを みきに まきつけておく。" },
	stage: "Basic",
	level: "16",

	attacks: [
		{
			name: { ja: "もってくる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からカードを1枚引く。" },
		},
		{
			name: { ja: "ハンドトリック" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分と自分についているすべてのカードを、自分の手札にもどす。（自分のベンチポケモンがいないなら、このワザは失敗。）" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 690709 },
		},
	],
	rarity: "None",
	dexId: [190],
}

export default card
