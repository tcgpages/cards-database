import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "カエンジシ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: { ja: "群れの 中で 一番 大きな 炎の たてがみを 持つ オスが リーダーとして 仲間を 率いる。" },
	stage: "Stage1",
	evolveFrom: { ja: "シシコ" },

	attacks: [
		{
			name: { ja: "かみくだく" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "おうじゃのほのお" },
			damage: 120,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを2個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 601938,
				cardmarket: 552864,
			},
		},
	],
	rarity: "Promo",
	dexId: [668],
}

export default card
