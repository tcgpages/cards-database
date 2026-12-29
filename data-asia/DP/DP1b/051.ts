import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "ムウマージ" },
	illustrator: "Mikiko Takeda",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "じゅもんのような なきごえを だして みみにした あいてを ずつうや げんかくで くるしめる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ムウマ" },
	level: 37,

	attacks: [
		{
			name: { ja: "うらみをはらす" },
			cost: ["Psychic"],
			effect: { ja: "自分の場の、ダメージカウンターがのっているポケモンの数ぶんのダメージカウンターを、相手にのせる。" },
		},
		{
			name: { ja: "サイコウェーブ" },
			damage: "30+",
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "相手のエネルギー×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+20" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699310,
				tcgplayer: 605685,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 699310,
				tcgplayer: 605685,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [429],
}

export default card
