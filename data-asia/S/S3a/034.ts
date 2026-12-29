import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ウパー" },
	illustrator: "Mina Nakai",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "冷たい 水の中で 生活。 あたりが 涼しくなると エサを 探しに 地上にも 現れる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "マッドショット" },
			damage: 10,
			cost: ["Fighting"],
		},
		{
			name: { ja: "たたく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571986 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [194],
}

export default card
