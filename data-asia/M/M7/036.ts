import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ブリムオン" },
	illustrator: "YASHIRO Nanaco",
	category: "Pokemon",
	hp: 150,
	types: ["Psychic"],

	description: { ja: "生き物の 気配が しない 森は 要注意。 ブリムオンの 縄張りに 入ったかも しれない。" },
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
			type: "normal",
			thirdParty: { tcgplayer: 735201 },
		},
	],
	regulationMark: "J",
	rarity: "Uncommon",
	dexId: [858],
}

export default card
