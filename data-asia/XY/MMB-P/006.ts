import { Card } from "../../../interfaces"
import Set from "../MMB-P"

const card: Card = {
	set: Set,
	name: { ja: "カエンジシ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 110,
	types: ["Fire"],

	description: { ja: "群れの 中で 一番 大きな 炎の たてがみを 持つ オスが リーダーとして 仲間を 率いる。" },
	stage: "Stage1",
	evolveFrom: { ja: "シシコ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "いかくのたてがみ" },
			effect: { ja: "このポケモンは、相手のたねポケモンからワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "しゃくねつのキバ" },
			damage: "60+",
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、このポケモンについている炎エネルギーを1個選び、トラッシュしてよい。その場合、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 792405,
				tcgplayer: 606407,
			},
		},
	],
	rarity: "None",
	dexId: [668],
}

export default card
