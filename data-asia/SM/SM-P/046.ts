import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ヤトウモリ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "体液を 燃やし 毒ガスを たく。 ガスを 吸った 敵が フラフラに なったあと 襲いかかるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スモッグ" },
			cost: ["Fire"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをどくにする。" },
		},
		{
			name: { ja: "ひのこ" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを、1個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598123,
				cardmarket: 468599,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [757],
}

export default card
