import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "レジギガス" },
	illustrator: "Ryuta Fuse",
	category: "Pokemon",
	hp: 150,
	types: ["Colorless"],

	description: { ja: "特殊な 氷山や 岩石 マグマから 自分の 姿に 似た ポケモンを つくったと 言われる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぶちかます" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
		{
			name: { ja: "レジボンバー" },
			damage: 180,
			cost: ["Water", "Fighting", "Metal", "Colorless", "Colorless"],
			effect: { ja: "相手の山札を上から1枚トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598467,
				cardmarket: 471589,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [486],
}

export default card
