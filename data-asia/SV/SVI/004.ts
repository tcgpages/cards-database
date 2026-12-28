import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "エクスレッグ" },
	illustrator: "akagi",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],

	description: { ja: "本気になると 畳んでいた 脚で 立ち上がり 決戦モードになる。 短時間で 敵を 制圧する。" },
	stage: "Stage1",
	evolveFrom: { ja: "マメバッタ" },

	attacks: [
		{
			name: { ja: "かいてんげり" },
			damage: 50,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 761024,
				tcgplayer: 593366,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [920],
}

export default card
