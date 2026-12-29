import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "タマザラシ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "りゅうひょうの うえを コロコロと ころがって かいがんに たどりつく。 およぐには ふべんな たいけい。" },
	stage: "Basic",
	level: 17,

	attacks: [
		{
			name: { ja: "ころがる" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "はりきる" },
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、次の自分の番、自分が使う「ころがる」のダメージは「40」になる。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 699035 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 699035 },
		},
	],
	rarity: "Common",
	dexId: [363],
}

export default card
