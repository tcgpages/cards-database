import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "リーフィア" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "晴れた 日に 寝ている リーフィアは 光合成を して きれいな 空気を 作り出しているのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	attacks: [
		{
			name: { ja: "アロマスリープ" },
			damage: 30,
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "マジカルリーフ" },
			damage: "50+",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加し、このポケモンのHPを「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564062,
				tcgplayer: 603490,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564062 },
		},
	],
	rarity: "Uncommon",
	dexId: [470],
}

export default card
