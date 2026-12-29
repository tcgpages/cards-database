import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "アイアント" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],

	description: { ja: "天敵の クイタランに 対して みんなで 役割分担 しながら 反撃して 巣から 追い払う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "そぎおとす" },
			cost: ["Colorless"],
			effect: { ja: "相手の手札を、オモテを見ないで4枚になるまで選び、トラッシュする。" },
		},
		{
			name: { ja: "シザークロス" },
			damage: "20+",
			cost: ["Metal", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564353,
				tcgplayer: 603342,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564353 },
		},
	],
	rarity: "Common",
	dexId: [632],
}

export default card
