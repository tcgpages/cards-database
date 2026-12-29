import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "キュウコン" },
	illustrator: "AKIRA EGAWA",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],

	description: { ja: "しっぽの １本 １本に 神通力が 込められている。 １０００年 生きると 言われる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ロコン" },

	attacks: [
		{
			name: { ja: "たたりめ" },
			damage: "30+",
			cost: ["Fire"],
			effect: { ja: "相手のバトルポケモンが特殊状態なら、90ダメージ追加。" },
		},
		{
			name: { ja: "ゆれるほのお" },
			damage: 90,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481754,
				tcgplayer: 594918,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [38],
}

export default card
