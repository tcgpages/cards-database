import { Card } from "../../../interfaces"
import Set from "../HXY"

const card: Card = {
	set: Set,
	name: { ja: "グラエナ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "優れた トレーナーの 命令には 絶対に 服従。 大昔に 群れで 行動していた 名残り。" },
	stage: "Stage1",
	evolveFrom: { ja: "ポチエナ" },

	attacks: [
		{
			name: { ja: "ハードバイト" },
			damage: "40+",
			cost: ["Darkness", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564570,
				tcgplayer: 606202,
			},
		},
	],
	rarity: "None",
	dexId: [262],
}

export default card
