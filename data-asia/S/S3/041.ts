import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ゴルーグ" },
	illustrator: "Anesaki Dynamic",
	category: "Pokemon",
	hp: 150,
	types: ["Psychic"],

	description: { ja: "古代人の お城の 壁には ゴルーグが ビームを 撃つための 砲台の ような 台座が ある。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゴビット" },

	attacks: [
		{
			name: { ja: "ばくれつチョップ" },
			damage: 80,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
		{
			name: { ja: "ゴルーグハンマー" },
			damage: 180,
			cost: ["Psychic", "Colorless", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568746 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [623],
}

export default card
