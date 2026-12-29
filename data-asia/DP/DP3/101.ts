import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "カクレオン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "からだの いろを じゆうに かえる のうりょくを もつ。おなかにある ギザギザもよう だけは かわらない。" },
	stage: "Basic",
	level: 28,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ほごしょく" },
			effect: { ja: "このポケモンが、このポケモンについている基本エネルギーと同じタイプの相手のポケモンからワザを受けるとき、そのダメージは「-40」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ブラインドスクラッチ" },
			damage: 60,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、相手へのダメージはなくなり、自分のポケモン1匹に、20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698884,
				tcgplayer: 605928,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698884,
				tcgplayer: 605928,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [352],
}

export default card
