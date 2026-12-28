import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ジュカインex" },
	illustrator: "PLANETA Yamashita",
	category: "Pokemon",
	hp: 310,
	types: ["Grass"],
	stage: "Stage2",
	evolveFrom: { ja: "ジュプトル" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "どくのツメ" },
			damage: 40,
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
		{
			name: { ja: "アサシンブレード" },
			damage: "160+",
			cost: ["Grass", "Grass"],
			effect: { ja: "相手のバトルポケモンが受けている特殊状態の数×50ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735173 },
		},
	],
	regulationMark: "J",
	rarity: "Double rare",
	dexId: [254],
}

export default card
