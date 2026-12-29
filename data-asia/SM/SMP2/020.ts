import { Card } from "../../../interfaces"
import Set from "../SMP2"

const card: Card = {
	set: Set,
	name: { ja: "ブルー" },
	illustrator: "Framestore",
	category: "Pokemon",
	hp: 60,
	types: ["Fairy"],

	description: { ja: "よく 懐いて よく 甘える。 その 仕草と 顔の ギャップで 若い 女性は メロメロらしい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 10,
			cost: ["Fairy"],
		},
		{
			name: { ja: "にらむ" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 596459 },
		},
	],
	regulationMark: "C",
	rarity: "Common",
	dexId: [209],
}

export default card
