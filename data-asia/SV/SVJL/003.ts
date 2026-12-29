import { Card } from "../../../interfaces"
import Set from "../SVJL"

const card: Card = {
	set: Set,
	name: { ja: "かがやくリザードン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 160,
	types: ["Fire"],

	description: { ja: "岩石も 焼けるような  灼熱の 炎を 吐いて  山火事を 起こすことが ある。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "エキサイトハート" },
			effect: { ja: "相手がすでにとったサイドの枚数ぶん、このポケモンがワザを使うための無エネルギーは少なくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "かえんばく" },
			damage: 250,
			cost: ["Fire", "Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「かえんばく」が使えない。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 770847,
				tcgplayer: 588627,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
	dexId: [6],
}

export default card
