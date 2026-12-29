import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "アブソル" },
	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "災害の 予兆を 感じると 姿を 見せる ために 災いを 呼ぶ ポケモンと 誤解されていた。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "どうこく" },
			effect: { ja: "このポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、相手の手札からオモテを見ないで1枚選び、トラッシュする。" },
		},
	],

	attacks: [
		{
			name: { ja: "シャドーコープ" },
			damage: 60,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [{ type: "holo" }],
	rarity: "Promo",
	dexId: [359],
}

export default card
