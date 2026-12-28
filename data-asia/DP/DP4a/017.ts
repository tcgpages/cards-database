import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ミズゴロウ" },
	illustrator: "Emi Yoshida",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "あたまの ひれで みずの ながれを かんじて まわりの ようすを しる。 いわを もちあげる ちからもち。" },
	stage: "Basic",
	level: 7,

	attacks: [
		{
			name: { ja: "どろかけ" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "がむしゃら" },
			damage: "30+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698677 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 698677 },
		},
	],
	rarity: "Common",
	dexId: [258],
}

export default card
