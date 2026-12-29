import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "チルタリス" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 80,
	types: ["Dragon"],

	description: { ja: "晴れた日 綿雲に まぎれながら 大空を 自由に 飛び回り 美しい ソプラノで 歌う。" },
	stage: "Stage1",
	evolveFrom: { ja: "チルット" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "たたかいのうた" },
			effect: { ja: "このポケモンがいるかぎり、自分の竜ポケモンが使うワザの、相手のバトルポケモンへのダメージは「+20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "つきさす" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598299,
				cardmarket: 469669,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [334],
}

export default card
