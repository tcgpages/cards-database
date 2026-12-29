import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "あったかピカチュウ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "尻尾を 立てて まわりの 様子を 探っていると ときどき 雷が 尻尾に 落ちてくる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あったまる" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復し、特殊状態もすべて回復する。" },
		},
		{
			name: { ja: "でんきショック" },
			damage: 20,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 601999,
				cardmarket: 553189,
			},
		},
	],
	rarity: "Promo",
	dexId: [25],
}

export default card
