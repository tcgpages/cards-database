import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "モロバレル" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "両腕の モンスターボールに 似た カサを ゆらゆらと 動かして 獲物を 誘う ダンスを 踊る。" },
	stage: "Stage1",
	evolveFrom: { ja: "タマゲタケ" },

	attacks: [
		{
			name: { ja: "どたばたほうし" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをどくとこんらんにする。" },
		},
		{
			name: { ja: "あやしいはんのう" },
			damage: 30,
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手のバトルポケモンがこんらんなら、そのポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562623,
				tcgplayer: 603207,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562623 },
		},
	],
	rarity: "Uncommon",
	dexId: [591],
}

export default card
