import { Card } from "../../../interfaces"
import Set from "../MEZ"

const card: Card = {
	set: Set,
	name: { ja: "サメハダー" },
	illustrator: "Kazumasa Yasukuni",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],

	description: { ja: "お尻から 海水を 噴射して 時速１２０キロの スピードで 泳ぎまわる 海の 暴れん坊。" },
	stage: "Stage1",
	evolveFrom: { ja: "キバニア" },

	attacks: [
		{
			name: { ja: "かみくだく" },
			damage: 60,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 709129 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [319],
}

export default card
