import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "チルタリス" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "晴れた日 綿雲に まぎれながら 大空を 自由に 飛び回り 美しい ソプラノで 歌う。" },
	stage: "Stage1",
	evolveFrom: { ja: "チルット" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Δ（デルタ）進化" },
			effect: { ja: "このカードは、最初の自分の番や出したばかりのポケモンからでも、手札から進化できる。" },
		},
		{
			type: "Ability",
			name: { ja: "クリアハミング" },
			effect: { ja: "このポケモンがいるかぎり、自分の無ポケモン全員の弱点は、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "つばさでうつ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563669,
				tcgplayer: 603807,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563669,
				tcgplayer: 603807,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [334],
}

export default card
