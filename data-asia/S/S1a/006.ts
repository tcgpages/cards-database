import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "ユキノオー" },
	illustrator: "Kazuma Koda",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: { ja: "大きな 腕を ハンマーの ように 振り下ろし ユキカブリを 狙う ダルマッカの 群れを 追い払う。" },
	stage: "Stage1",
	evolveFrom: { ja: "ユキカブリ" },

	attacks: [
		{
			name: { ja: "アロマスリープ" },
			damage: 80,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "メガトンラリアット" },
			damage: 140,
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570189 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [460],
}

export default card
