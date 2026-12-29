import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "スワンナ" },
	illustrator: "Taira Akitsu",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],

	description: { ja: "夜明けと ともに スワンナたちは 踊りはじめる。 真ん中で 踊る スワンナが 群れの リーダー。" },
	stage: "Stage1",
	evolveFrom: { ja: "コアルヒー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "スカイサーカス" },
			effect: { ja: "この番、自分の手札から「とりつかい」を出して使っていたなら、このポケモンがワザを使うためのエネルギーは、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "フェザースラッシュ" },
			damage: "70+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、自分の手札を1枚選び、トラッシュする。その場合、70ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568792 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [581],
}

export default card
