import { Card } from "../../../interfaces"
import Set from "../CP3"

const card: Card = {
	set: Set,
	name: { ja: "ゴクリン" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "ママがキッチンに立つと 最高に ハッピーなことが 起こるんだ。 思わず ノドが ごくり！" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ハラペコ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563129 },
		},
	],
	rarity: "Common",
	dexId: [316],
}

export default card
