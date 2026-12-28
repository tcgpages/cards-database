import { Card } from "../../../interfaces"
import Set from "../DPt-GBhi"

const card: Card = {
	set: Set,
	name: { ja: "ヒコザル" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 50,
	types: ["Fire"],

	description: { ja: "とても みがるな ポケモン。 まわりが もえないように おしりの ほのおを けしてから ねむる。" },
	stage: "Basic",
	level: 11,

	attacks: [
		{
			name: { ja: "チョップ" },
			damage: 10,
			cost: ["Fire"],
		},
		{
			name: { ja: "とびつく" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 678460,
				tcgplayer: 608958,
			},
		},
	],
	rarity: "None",
	dexId: [390],
}

export default card
