import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "バリヤード" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 80,
	types: ["Fairy"],

	description: { ja: "人を 信じこませるのが うまい。 パントマイムで 作った 壁が 本当に 現れるという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "トリック" },
			cost: ["Colorless"],
			effect: {
				ja: "自分または相手の場のポケモンについている「ポケモンのどうぐ」を1枚選び、選んだ側の場のポケモンにつけ替える。（選んだ「ポケモンのどうぐ」をつけられるポケモンがいない場合、このワザは失敗。）",
			},
		},
		{
			name: { ja: "とじこめる" },
			damage: 30,
			cost: ["Fairy", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563800,
				tcgplayer: 603774,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563800,
				tcgplayer: 603774,
			},
		},
	],
	rarity: "Common",
	dexId: [122],
}

export default card
