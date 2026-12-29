import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ボスごっこピカチュウ マグマ団" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "電気を 溜める 性質。 時々 思い切り 放電 しないと ストレスを 感じる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "だいちのやぼう？" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンについている水エネルギーを、1個トラッシュする。" },
		},
		{
			name: { ja: "ピカパンチ" },
			damage: 50,
			cost: ["Lightning", "Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 598270 },
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [25],
}

export default card
