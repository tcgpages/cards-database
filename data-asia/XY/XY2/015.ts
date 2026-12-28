import { Card } from "../../../interfaces"
import Set from "../XY2"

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
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564318,
				tcgplayer: 603392,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564318 },
		},
	],
	rarity: "Rare",
	dexId: [668],
}

export default card
