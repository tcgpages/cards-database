import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ゴース" },
	illustrator: "Keiji Kinebuchi",
	category: "Pokemon",
	hp: 40,
	types: ["Psychic"],

	description: { ja: "うすい ガス状の 生命体。 ガスに つつまれると インドゾウも ２秒で たおれる。" },
	stage: "Basic",
	level: 8,

	attacks: [
		{
			name: { ja: "ちいさいうらみ" },
			cost: ["Psychic"],
			effect: { ja: "次の相手の番、このポケモンが、相手のポケモンからワザのダメージできぜつしたなら、ワザを使ったポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "あくむ" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562501,
				tcgplayer: 606107,
			},
		},
	],
	rarity: "Common",
	dexId: [92],
}

export default card
