import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "チルタリス" },
	illustrator: "HiRON",
	category: "Pokemon",
	hp: 70,
	types: ["Dragon"],

	description: { ja: "心が 通い合った 人がいると やわらかく 美しい 羽で そっと 包み込み ハミングする。" },
	stage: "Stage1",
	evolveFrom: { ja: "チルット" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "たたかいのうた" },
			effect: { ja: "このポケモンがいるかぎり、自分の竜ポケモンが使うワザの、バトルポケモンへのダメージは「+20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "かっくう" },
			damage: 40,
			cost: ["Water", "Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 569110 },
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 569110,
				tcgplayer: 601515,
			},
		},
	],
	rarity: "Rare",
	dexId: [334],
}

export default card
