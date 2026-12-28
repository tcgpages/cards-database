import { Card } from "../../../interfaces"
import Set from "../MMB-P"

const card: Card = {
	set: Set,
	name: { ja: "ゴルバット" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "かみついたら 最後。死ぬほど 血を 吸いまくるので 重たくなって 自分で 飛べなくなることもある。" },
	stage: "Stage1",
	evolveFrom: { ja: "ズバット" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "こっそりかみつく" },
			effect: { ja: "この特性は、このカードを手札から出して進化させたとき、1回使える。相手のポケモンを1匹選び、ダメカンを2個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "おうだんひこう" },
			cost: ["Colorless"],
			effect: { ja: "相手のポケモン全員に、それぞれ10ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 792409,
				tcgplayer: 606419,
			},
		},
	],
	rarity: "None",
	dexId: [42],
}

export default card
