import { Card } from "../../../interfaces"
import Set from "../PBG"

const card: Card = {
	set: Set,
	name: { ja: "キリキザン" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "数匹の コマタナを 戦わせ 傷つき 動けなくなった 獲物を まっぷたつにする 怖い ポケモン。" },
	stage: "Stage1",
	evolveFrom: { ja: "コマタナ" },

	attacks: [
		{
			name: { ja: "きりおとす" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "スライスブレード" },
			damage: 70,
			cost: ["Darkness", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 567981 },
		},
	],
	rarity: "None",
	dexId: [625],
}

export default card
