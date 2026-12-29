import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "デンリュウ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 130,
	types: ["Lightning"],

	description: { ja: "しっぽの さきが ひかりかがやく。 むかしの ひとたちは その あかりを つかって あいずを おくりあった。" },
	stage: "Stage2",
	evolveFrom: { ja: "モココ" },
	level: 52,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ジャミング" },
			effect: {
				ja: "相手プレイヤーが、手札から「サポーター」を出して使うたび、その「サポーター」の効果の後、相手のポケモン全員に、ダメージカウンターを、それぞれ1個ずつのせる。すでに自分の別のポケモンの「ジャミング」がはたらいているなら、このボディーははたらかない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "クラスターボルト" },
			damage: 70,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、自分の雷エネルギーをすべてトラッシュしてよい。その場合、エネルギーがついている相手のベンチポケモン全員にも、それぞれ20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+30" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698818,
				tcgplayer: 605885,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698818,
				tcgplayer: 605885,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [181],
}

export default card
