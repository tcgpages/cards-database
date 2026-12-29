import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ゴマゾウ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "あいじょう ひょうげんで はなを ぶつけてくるが ちからが あるので きをつけないと ふっとばされる。" },
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ぶあついかわ" },
			effect: { ja: "このポケモンにエネルギーがついているなら、このポケモンが受けるワザのダメージは「-10」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "いわくだき" },
			damage: "20+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608556,
				cardmarket: 566074,
			},
		},
	],
	rarity: "Promo",
	dexId: [231],
}

export default card
