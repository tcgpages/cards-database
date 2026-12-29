import { Card } from "../../../interfaces"
import Set from "../SVJP"

const card: Card = {
	set: Set,
	name: { ja: "セグレイブ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 160,
	types: ["Water"],

	description: { ja: "極低温の 冷気を 口から 噴射。 灼熱の マグマでも 瞬時に 凍りつかせてしまう。" },
	stage: "Stage2",
	evolveFrom: { ja: "セゴール" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "きょくていおん" },
			effect: { ja: "自分の番に何回でも使える。自分の手札から「基本水エネルギー」を1枚選び、自分のポケモンにつける。" },
		},
	],

	attacks: [
		{
			name: { ja: "バスターテール" },
			damage: 130,
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 770911,
				tcgplayer: 588618,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [998],
}

export default card
