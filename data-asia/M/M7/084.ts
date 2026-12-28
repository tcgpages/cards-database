import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ブリムオン" },
	illustrator: "mashu",
	category: "Pokemon",
	hp: 150,
	types: ["Psychic"],
	stage: "Stage2",
	evolveFrom: { ja: "テブリム" },

	attacks: [
		{
			name: { ja: "サイケこうせん" },
			damage: 40,
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "マジックテンタクル" },
			damage: "100+",
			cost: ["Psychic", "Psychic"],
			effect: { ja: "おたがいの山札を上から1枚ずつトラッシュし、その中にあるトレーナーズの枚数×100ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735350 },
		},
	],
	regulationMark: "J",
	rarity: "Illustration rare",
	dexId: [858],
}

export default card
