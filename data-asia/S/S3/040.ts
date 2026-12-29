import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ゴビット" },
	illustrator: "Ryuta Fuse",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "粘土から 生み出された 古代の ポケモン。 なぜか 大岩を 並べ続ける ものも いる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ころがる" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
		},
		{
			name: { ja: "ぶちかます" },
			damage: 50,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568745 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [622],
}

export default card
