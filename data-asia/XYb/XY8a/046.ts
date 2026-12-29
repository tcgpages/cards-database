import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "オノンド" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Dragon"],

	description: { ja: "キバは 二度と 生え変わらないので 戦い終わると 川原の 岩を 使って 丹念に 磨きあげる。" },
	stage: "Stage1",
	evolveFrom: { ja: "キバゴ" },

	attacks: [
		{
			name: { ja: "するどいキバ" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ドラゴンキラー" },
			damage: "60+",
			cost: ["Fighting", "Metal", "Colorless"],
			effect: { ja: "相手のバトルポケモンが竜タイプなら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563364,
				tcgplayer: 604010,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563364 },
		},
	],
	rarity: "Uncommon",
	dexId: [611],
}

export default card
