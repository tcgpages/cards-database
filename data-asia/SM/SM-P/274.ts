import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ブースター" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 110,
	types: ["Fire"],

	description: { ja: "大きく 空気を 吸い込むのは 攻撃の サイン。 １７００度の 炎が 襲ってくるぞ。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ほのおのうず" },
			damage: 130,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーを、2個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598351,
				cardmarket: 469929,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [136],
}

export default card
