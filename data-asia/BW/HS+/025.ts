import { Card } from "../../../interfaces"
import Set from "../HS+"

const card: Card = {
	set: Set,
	name: { ja: "ミネズミ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "ほほの 袋に エサを ためこみ 何日も 見張りを 続ける。 しっぽで 仲間に 合図する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "かみつく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 569884 },
		},
	],
	rarity: "None",
	dexId: [504],
}

export default card
