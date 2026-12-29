import { Card } from "../../../interfaces"
import Set from "../BKW"

const card: Card = {
	set: Set,
	name: { ja: "バニリッチ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "辺りの 空気を 冷やして 氷の 粒を 発生 させて 敵の 体を 凍りつかせる。" },
	stage: "Stage1",
	evolveFrom: { ja: "バニプッチ" },

	attacks: [
		{
			name: { ja: "スノーアイス" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604975,
				cardmarket: 567998,
			},
		},
	],
	rarity: "None",
	dexId: [583],
}

export default card
