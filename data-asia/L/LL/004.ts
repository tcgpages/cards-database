import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "モジャンボ" },
	illustrator: "Hideaki Hakozaki",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "モンジャラ" },

	attacks: [
		{
			name: { ja: "おしつぶす" },
			damage: "20×",
			cost: ["Colorless"],
			effect: { ja: "このポケモンについているエネルギーの数×20ダメージ。" },
		},
		{
			name: { ja: "しばきたおす" },
			damage: 30,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。ウラなら、相手のバトルポケモンについているエネルギーを1個、ロストゾーンにおく。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 668938,
				tcgplayer: 608623,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [465],
}

export default card
