import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "モロバレルex" },
	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 260,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "タマゲタケ" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ほうしだま" },
			damage: 30,
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "マッシュスイング" },
			damage: "100+",
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、80ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 801237,
				tcgplayer: 630164,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [591],
}

export default card
