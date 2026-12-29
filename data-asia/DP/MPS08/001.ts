import { Card } from "../../../interfaces"
import Set from "../MPS08"

const card: Card = {
	set: Set,
	name: { ja: "氷空のシェイミ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],
	stage: "Basic",
	level: "62",

	attacks: [
		{
			name: { ja: "しぜんのめぐみ" },
			cost: ["Grass"],
			effect: { ja: "自分の手札の草エネルギーを1枚、自分のポケモンにつける。" },
		},
		{
			name: { ja: "エナジーボール" },
			damage: "50+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "ワザエネルギーよりも多くエネルギーがついているなら、多いエネルギー×20ダメージを追加。追加できるのはエネルギー2個ぶんまで。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 566524,
				tcgplayer: 613766,
			},
		},
	],
	rarity: "None",
	dexId: [492],
}

export default card
