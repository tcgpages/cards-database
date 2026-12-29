import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "メタモン" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "全身の 細胞を 組み替えて 見たものの 形 そっくりに 変身する 能力を 持つ。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "メタモルジーン" },
			effect: { ja: "このポケモンは、バトル場にいるかぎり、相手のバトルポケモンが持っているワザを使える。［ワザを使うためのエネルギーは必要。］" },
		},
	],

	attacks: [
		{
			name: { ja: "ペタッとつく" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから基本エネルギーを1枚選び、このポケモンにつける。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 601982,
				cardmarket: 553104,
			},
		},
	],
	rarity: "Promo",
	dexId: [132],
}

export default card
